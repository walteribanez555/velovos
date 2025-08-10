import { Request, Response } from 'express';
import { VertexAIService } from '../../../shared/services/vertex-ai.service';
import {
  CreatePlaceDto,
  LocalRecommendationDto,
  UpdatePlaceDto,
} from '../dtos/place.dto';
import { PlaceRepository } from '../repositories/place.repository';
import { PlaceService } from '../services/place.service';

export class PlacesController {
  private placeService: PlaceService;
  private vertexAIService: VertexAIService;

  constructor(placeRepository: PlaceRepository) {
    this.placeService = new PlaceService(placeRepository);
    this.vertexAIService = VertexAIService.getInstance();
  }

  // Basic CRUD handlers
  async createPlace(req: Request, res: Response): Promise<void> {
    try {
      const placeData: CreatePlaceDto = req.body;
      const newPlace = await this.placeService.createPlace(placeData);
      res.status(201).json({
        success: true,
        data: newPlace,
        message: 'Place created successfully',
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error ? error.message : 'Failed to create place',
      });
    }
  }

  async getAllPlaces(req: Request, res: Response): Promise<void> {
    try {
      const places = await this.placeService.getAllPlaces();
      res.status(200).json({
        success: true,
        data: places,
        count: places.length,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error:
          error instanceof Error ? error.message : 'Failed to fetch places',
      });
    }
  }

  async getPlaceById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const place = await this.placeService.getPlaceById(id);
      res.status(200).json({
        success: true,
        data: place,
      });
    } catch (error) {
      res.status(404).json({
        success: false,
        error: error instanceof Error ? error.message : 'Place not found',
      });
    }
  }

  async updatePlace(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const updateData: UpdatePlaceDto = req.body;
      const updatedPlace = await this.placeService.updatePlace(id, updateData);
      res.status(200).json({
        success: true,
        data: updatedPlace,
        message: 'Place updated successfully',
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error ? error.message : 'Failed to update place',
      });
    }
  }

  async deletePlace(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await this.placeService.deletePlace(id);
      res.status(200).json({
        success: true,
        message: 'Place deleted successfully',
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error ? error.message : 'Failed to delete place',
      });
    }
  }

  // Advanced query handlers
  async findPlacesByLocation(req: Request, res: Response): Promise<void> {
    try {
      const { lat, long, radius } = req.query;
      const places = await this.placeService.findPlacesByLocation(
        parseFloat(lat as string),
        parseFloat(long as string),
        parseFloat(radius as string),
      );
      res.status(200).json({
        success: true,
        data: places,
        count: places.length,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to fetch places by location',
      });
    }
  }

  async findPlacesByTags(req: Request, res: Response): Promise<void> {
    try {
      const { tags } = req.query;
      const tagArray = Array.isArray(tags)
        ? tags.filter((tag): tag is string => typeof tag === 'string')
        : tags
          ? [tags as string]
          : [];
      const places = await this.placeService.findPlacesByTags(tagArray);
      res.status(200).json({
        success: true,
        data: places,
        count: places.length,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to fetch places by tags',
      });
    }
  }

  async findPlacesByPriceRange(req: Request, res: Response): Promise<void> {
    try {
      const { minPrice, maxPrice } = req.query;
      const places = await this.placeService.findPlacesByPriceRange(
        parseFloat(minPrice as string),
        parseFloat(maxPrice as string),
      );
      res.status(200).json({
        success: true,
        data: places,
        count: places.length,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to fetch places by price range',
      });
    }
  }

  async searchPlacesByName(req: Request, res: Response): Promise<void> {
    try {
      const { name } = req.query;
      const places = await this.placeService.searchPlacesByName(name as string);
      res.status(200).json({
        success: true,
        data: places,
        count: places.length,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to search places by name',
      });
    }
  }

  async findPlacesWithRoomType(req: Request, res: Response): Promise<void> {
    try {
      const { roomTypeName } = req.params;
      const places =
        await this.placeService.findPlacesWithRoomType(roomTypeName);
      res.status(200).json({
        success: true,
        data: places,
        count: places.length,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to fetch places with room type',
      });
    }
  }

  async findPlacesInBudget(req: Request, res: Response): Promise<void> {
    try {
      const { maxBudget } = req.params;
      const places = await this.placeService.findPlacesInBudget(
        parseFloat(maxBudget),
      );
      res.status(200).json({
        success: true,
        data: places,
        count: places.length,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to fetch places in budget',
      });
    }
  }

  async findPlacesWithSocialMedia(req: Request, res: Response): Promise<void> {
    try {
      const places = await this.placeService.findPlacesWithSocialMedia();
      res.status(200).json({
        success: true,
        data: places,
        count: places.length,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to fetch places with social media',
      });
    }
  }

  async getPlacesByAveragePrice(req: Request, res: Response): Promise<void> {
    try {
      const places = await this.placeService.getPlacesByAveragePrice();
      res.status(200).json({
        success: true,
        data: places,
        count: places.length,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to fetch places by average price',
      });
    }
  }

  async findPlacesNearby(req: Request, res: Response): Promise<void> {
    try {
      const { maxDistance } = req.params;
      const { lat, long } = req.query;
      const places = await this.placeService.findPlacesNearby(
        parseFloat(lat as string),
        parseFloat(long as string),
        parseFloat(maxDistance),
      );
      res.status(200).json({
        success: true,
        data: places,
        count: places.length,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to fetch nearby places',
      });
    }
  }

  // Room type management handlers
  async addRoomType(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const roomType = req.body;
      const place = await this.placeService.addRoomType(id, roomType);
      res.status(200).json({
        success: true,
        data: place,
        message: 'Room type added successfully',
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error ? error.message : 'Failed to add room type',
      });
    }
  }

  async updateRoomType(req: Request, res: Response): Promise<void> {
    try {
      const { id, roomTypeId } = req.params;
      const updateData = req.body;
      const place = await this.placeService.updateRoomType(
        id,
        roomTypeId,
        updateData,
      );
      res.status(200).json({
        success: true,
        data: place,
        message: 'Room type updated successfully',
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error ? error.message : 'Failed to update room type',
      });
    }
  }

  async removeRoomType(req: Request, res: Response): Promise<void> {
    try {
      const { id, roomTypeId } = req.params;
      const place = await this.placeService.removeRoomType(id, roomTypeId);
      res.status(200).json({
        success: true,
        data: place,
        message: 'Room type removed successfully',
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error ? error.message : 'Failed to remove room type',
      });
    }
  }

  // Social link management handlers
  async addSocialLink(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const socialLink = req.body;
      const place = await this.placeService.addSocialLink(id, socialLink);
      res.status(200).json({
        success: true,
        data: place,
        message: 'Social link added successfully',
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error ? error.message : 'Failed to add social link',
      });
    }
  }

  async updateSocialLink(req: Request, res: Response): Promise<void> {
    try {
      const { id, socialLinkId } = req.params;
      const updateData = req.body;
      const place = await this.placeService.updateSocialLink(
        id,
        socialLinkId,
        updateData,
      );
      res.status(200).json({
        success: true,
        data: place,
        message: 'Social link updated successfully',
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to update social link',
      });
    }
  }

  async removeSocialLink(req: Request, res: Response): Promise<void> {
    try {
      const { id, socialLinkId } = req.params;
      const place = await this.placeService.removeSocialLink(id, socialLinkId);
      res.status(200).json({
        success: true,
        data: place,
        message: 'Social link removed successfully',
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to remove social link',
      });
    }
  }

  // Tag management handlers
  async addTag(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const { tag } = req.body;
      const place = await this.placeService.addTag(id, tag);
      res.status(200).json({
        success: true,
        data: place,
        message: 'Tag added successfully',
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error instanceof Error ? error.message : 'Failed to add tag',
      });
    }
  }

  async removeTag(req: Request, res: Response): Promise<void> {
    try {
      const { id, tag } = req.params;
      const place = await this.placeService.removeTag(id, tag);
      res.status(200).json({
        success: true,
        data: place,
        message: 'Tag removed successfully',
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error instanceof Error ? error.message : 'Failed to remove tag',
      });
    }
  }

  // AI-Enhanced endpoints
  async getPlacesWithAIRecommendation(
    req: Request,
    res: Response,
  ): Promise<void> {
    try {
      const { preferences } = req.body;
      const places = await this.placeService.getAllPlaces();

      const recommendation =
        await this.vertexAIService.generatePlacesRecommendation(
          places,
          preferences || {},
        );

      res.status(200).json({
        success: true,
        data: places,
        count: places.length,
        aiRecommendation: recommendation,
        message: 'Places retrieved with AI recommendation',
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to get places with AI recommendation',
      });
    }
  }

  async generateContent(req: Request, res: Response): Promise<void> {
    try {
      const { summary, list, project } = req.body;

      const content = await this.vertexAIService.generateContent({
        summary,
        list,
        project,
      });

      res.status(200).json({
        success: true,
        data: JSON.parse(content),
        message: 'Content generated successfully',
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error:
          error instanceof Error ? error.message : 'Failed to generate content',
      });
    }
  }

  async chatWithAI(req: Request, res: Response): Promise<void> {
    try {
      const { messages, document } = req.body;

      const response = await this.vertexAIService.generateChatResponse({
        messages,
        document,
      });

      res.status(200).json({
        success: true,
        data: {
          message: response,
        },
        message: 'Chat response generated successfully',
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to generate chat response',
      });
    }
  }

  async searchPlacesWithAI(req: Request, res: Response): Promise<void> {
    try {
      const { query, preferences } = req.body;

      // Get all places first
      const allPlaces = await this.placeService.getAllPlaces();

      // Create a document summary for AI
      const placesSummary = allPlaces
        .map((place) => ({
          name: place.name,
          summary: place.summary,
          prices: place.prices,
          tags: place.tags,
          location: { lat: place.lat, long: place.long },
        }))
        .join('\n\n');

      // Use AI to understand the query and filter places
      const aiResponse = await this.vertexAIService.generateChatResponse({
        messages: [
          {
            text: `User is looking for: ${query}. Available places: ${placesSummary}`,
            isGpt: false,
          },
        ],
        document: placesSummary,
      });

      // Filter places based on query (simple keyword matching for now)
      const filteredPlaces = allPlaces.filter((place) => {
        const searchText =
          `${place.name} ${place.summary} ${place.tags.join(' ')}`.toLowerCase();
        return query
          .toLowerCase()
          .split(' ')
          .some((word: string) => searchText.includes(word));
      });

      res.status(200).json({
        success: true,
        data: filteredPlaces,
        count: filteredPlaces.length,
        aiInsight: aiResponse,
        message: 'Places searched with AI insights',
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error:
          error instanceof Error
            ? error.message
            : 'Failed to search places with AI',
      });
    }
  }

  // New endpoint for local recommendations
  async getLocalRecommendations(req: Request, res: Response): Promise<void> {
    try {
      const { prompt, limit = 3 }: LocalRecommendationDto = req.body;

      if (!prompt || typeof prompt !== 'string') {
        res.status(400).json({
          success: false,
          error: 'Prompt is required and must be a string',
        });
        return;
      }

      const result = await this.placeService.getLocalRecommendations(
        prompt,
        typeof limit === 'number' ? limit : parseInt(limit as string),
      );

      res.status(200).json({
        success: true,
        data: {
          places: result.places,
          recommendation: result.recommendation,
        },
        count: result.places.length,
        message: 'Local recommendations generated successfully',
      });
    } catch (error) {
      console.error('Error in getLocalRecommendations:', error);

      // Check if it's a VertexAI error
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';

      if (
        errorMessage.includes('VertexAI') ||
        errorMessage.includes('AI') ||
        errorMessage.includes('generate')
      ) {
        res.status(503).json({
          success: false,
          error: 'AI service temporarily unavailable. Please try again later.',
          details: errorMessage,
        });
      } else {
        res.status(500).json({
          success: false,
          error: 'Failed to generate local recommendations',
          details: errorMessage,
        });
      }
    }
  }
}
