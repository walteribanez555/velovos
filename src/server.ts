import cors from 'cors';
import express, { Application, NextFunction, Request, Response } from 'express';
import { AppModule } from './app.module';
import { envs } from './configs';

export class Server {
  private app: Application;
  private port: number;
  private appModule: AppModule;

  constructor() {
    this.app = express();
    this.port = envs.app.port;
    this.appModule = new AppModule();
    this.initializeMiddleware();
    this.initializeRoutes();
    this.initializeErrorHandling();
  }

  private initializeMiddleware(): void {
    // CORS configuration - Allow all origins
    this.app.use(
      cors({
        origin: true, // Allow all origins
        credentials: true, // Allow credentials
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
        allowedHeaders: [
          'Origin',
          'X-Requested-With',
          'Content-Type',
          'Accept',
          'Authorization',
          'X-API-Key',
        ],
        exposedHeaders: ['Content-Length', 'X-Requested-With'],
        maxAge: 86400, // 24 hours
      }),
    );

    // Pre-flight requests
    this.app.options('*', cors());

    // Body parsing middleware
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true, limit: '10mb' }));

    // Security headers middleware
    this.app.use((req: Request, res: Response, next: NextFunction) => {
      res.header('X-Content-Type-Options', 'nosniff');
      res.header('X-Frame-Options', 'DENY');
      res.header('X-XSS-Protection', '1; mode=block');
      res.header('Access-Control-Allow-Origin', '*');
      res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
      res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, X-API-Key');
      next();
    });

    // Request logging middleware
    this.app.use((req: Request, res: Response, next: NextFunction) => {
      console.log(`${new Date().toISOString()} - ${req.method} ${req.path} - Origin: ${req.get('Origin') || 'Unknown'}`);
      next();
    });

    // Error handling for malformed JSON
    this.app.use((error: Error, req: Request, res: Response, next: NextFunction) => {
      if (error instanceof SyntaxError && 'body' in error) {
        return res.status(400).json({
          success: false,
          error: 'Invalid JSON format',
          details: error.message,
        });
      }
      next(error);
    });
  }

  private initializeRoutes(): void {
    // Health check endpoint
    this.app.get('/health', (req: Request, res: Response) => {
      res.status(200).json({
        success: true,
        status: 'healthy',
        timestamp: new Date().toISOString(),
        environment: envs.app.environment,
        message: 'Server is running',
      });
    });

    // API version endpoint
    this.app.get('/api/version', (req: Request, res: Response) => {
      res.status(200).json({
        success: true,
        data: {
          name: envs.app.name,
          version: envs.app.version,
          description: envs.app.description,
          environment: envs.app.environment,
        },
      });
    });

    // Module routes - using the appModule router directly
    this.app.use('/api', this.appModule.getRouter());

    // 404 handler
    this.app.use('*', (req: Request, res: Response) => {
      res.status(404).json({
        success: false,
        error: 'Route not found',
        path: req.originalUrl,
      });
    });
  }

  private initializeErrorHandling(): void {
    // Global error handler
    this.app.use(
      (error: Error, req: Request, res: Response, next: NextFunction) => {
        console.error('Global error handler:', error);

        res.status(500).json({
          success: false,
          error:
            envs.app.environment === 'production'
              ? 'Internal server error'
              : error.message,
          timestamp: new Date().toISOString(),
        });
      },
    );
  }

  public async start(): Promise<void> {
    try {
      // Initialize the AppModule (which includes database initialization)
      await this.appModule.initialize();

      // Start the server
      this.app.listen(this.port, () => {
        console.log(
          `🚀 Server is running on http://${envs.app.host}:${this.port}`,
        );
        console.log(`📊 Environment: ${envs.app.environment}`);
        console.log(
          `🔗 Health check: http://${envs.app.host}:${this.port}/health`,
        );
        console.log(
          `📋 API version: http://${envs.app.host}:${this.port}/api/version`,
        );
        console.log(
          `📢 Adds-on API: http://${envs.app.host}:${this.port}/api/adds-on`,
        );
        console.log(
          `🏠 Places API: http://${envs.app.host}:${this.port}/api/places`,
        );
      });
    } catch (error) {
      console.error('❌ Failed to start server:', error);
      process.exit(1);
    }
  }

  public getApp(): Application {
    return this.app;
  }
}

// Create and start the server
const server = new Server();

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  process.exit(0);
});

// Start the server
server.start().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
