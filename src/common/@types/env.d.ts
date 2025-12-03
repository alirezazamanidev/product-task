declare namespace NodeJS {
  interface ProcessEnv {
    // Application
    APP_PORT: string;
    BASE_URL_STATIC: string;
    NODE_ENV: 'development' | 'production' | 'test';
    // MongoDb
    MONGO_URI: string;
  }
}
