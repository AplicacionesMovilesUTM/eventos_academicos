const path = require('path');

const swaggerDefinition = {
  openapi: '3.0.3',
  info: {
    title: 'Eventos Académicos API',
    version: '1.0.0',
    description: 'Documentación del backend del módulo de eventos académicos.',
  },
  servers: [
    {
      url: 'http://localhost:3000',
      description: 'Servidor local',
    },
  ],
  components: {
    schemas: {
      Evento: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            example: 1,
          },
          nombre: {
            type: 'string',
            nullable: true,
            example: 'IA 2026',
          },
          descripcion: {
            type: 'string',
            nullable: true,
            example: 'Conferencia sobre IA',
          },
          fecha: {
            type: 'string',
            format: 'date',
            example: '2026-09-10',
          },
          hora: {
            type: 'string',
            format: 'time',
            example: '09:00:00',
          },
          lugar: {
            type: 'string',
            nullable: true,
            example: 'Auditorio A',
          },
          tipo: {
            type: 'string',
            enum: ['Fiesta', 'Seminario', 'Catedra', 'Olimpiadas'],
            example: 'Seminario',
          },
          estado: {
            type: 'string',
            enum: ['Programado', 'Finalizado'],
            example: 'Programado',
          },
        },
        required: ['id', 'fecha', 'hora', 'tipo', 'estado'],
      },
      EventoInput: {
        type: 'object',
        properties: {
          nombre: {
            type: 'string',
            example: 'IA 2026',
            minLength: 3,
            maxLength: 20,
          },
          descripcion: {
            type: 'string',
            example: 'Conferencia sobre IA',
            minLength: 5,
            maxLength: 50,
          },
          fecha: {
            type: 'string',
            format: 'date',
            example: '2026-09-10',
          },
          hora: {
            type: 'string',
            example: '09:00:00',
            pattern: '^([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d$',
          },
          lugar: {
            type: 'string',
            example: 'Auditorio A',
            minLength: 3,
            maxLength: 25,
          },
          tipo: {
            type: 'string',
            enum: ['Fiesta', 'Seminario', 'Catedra', 'Olimpiadas'],
            example: 'Seminario',
          },
          estado: {
            type: 'string',
            enum: ['Programado', 'Finalizado'],
            example: 'Programado',
          },
        },
        required: [
          'nombre',
          'descripcion',
          'fecha',
          'hora',
          'lugar',
          'tipo',
          'estado',
        ],
      },
      EventoResponse: {
        type: 'object',
        properties: {
          message: {
            type: 'string',
            example: 'Evento encontrado correctamente',
          },
          data: {
            $ref: '#/components/schemas/Evento',
          },
        },
        required: ['message', 'data'],
      },
      EventoListResponse: {
        type: 'object',
        properties: {
          message: {
            type: 'string',
            example: 'Eventos obtenidos correctamente',
          },
          total: {
            type: 'integer',
            example: 5,
          },
          data: {
            type: 'array',
            items: {
              $ref: '#/components/schemas/Evento',
            },
          },
        },
        required: ['message', 'total', 'data'],
      },
      NotFoundResponse: {
        type: 'object',
        properties: {
          message: {
            type: 'string',
            example: 'Evento no encontrado',
          },
        },
        required: ['message'],
      },
      ValidationErrorResponse: {
        type: 'object',
        properties: {
          message: {
            type: 'string',
            example: 'Validación fallida',
          },
          errors: {
            type: 'array',
            items: {
              type: 'string',
            },
          },
        },
        required: ['message', 'errors'],
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          message: {
            type: 'string',
            example: 'Error interno del servidor',
          },
        },
        required: ['message'],
      },
    },
  },
};

const swaggerOptions = {
  definition: swaggerDefinition,
  apis: [path.join(__dirname, '../routes/*.js')],
};

module.exports = swaggerOptions;
