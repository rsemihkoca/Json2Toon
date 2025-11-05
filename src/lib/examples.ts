export const exampleTemplates = {
  apiResponse: {
    name: 'API Response',
    json: `{
  "status": "success",
  "data": {
    "user": {
      "id": 12345,
      "name": "John Doe",
      "email": "john@example.com",
      "role": "admin",
      "active": true
    },
    "posts": [
      {
        "id": 1,
        "title": "First Post",
        "content": "This is my first post",
        "likes": 42
      },
      {
        "id": 2,
        "title": "Second Post",
        "content": "Another great post",
        "likes": 87
      }
    ]
  },
  "timestamp": 1234567890
}`
  },
  configFile: {
    name: 'Config File',
    json: `{
  "app": {
    "name": "MyApp",
    "version": "1.0.0",
    "debug": false
  },
  "database": {
    "host": "localhost",
    "port": 5432,
    "name": "mydb",
    "ssl": true
  },
  "features": {
    "authentication": true,
    "analytics": true,
    "notifications": false
  },
  "limits": {
    "maxUsers": 1000,
    "maxRequests": 10000
  }
}`
  },
  promptTemplate: {
    name: 'Prompt Template',
    json: `{
  "system": "You are a helpful AI assistant",
  "context": {
    "role": "expert",
    "tone": "professional",
    "language": "English"
  },
  "instructions": [
    "Be concise and clear",
    "Provide examples when helpful",
    "Ask clarifying questions if needed"
  ],
  "constraints": {
    "maxLength": 500,
    "format": "markdown",
    "includeReferences": true
  }
}`
  }
};

export type TemplateKey = keyof typeof exampleTemplates;
