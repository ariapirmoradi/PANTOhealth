<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

<p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications, applied to an IoT Data Management System.</p>

## Description

This repository contains the source code for an IoT Data Management System built with the [Nest](https://github.com/nestjs/nest) framework.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v18 or higher)
- [Docker](https://www.docker.com/products/docker-desktop/)
- [Docker Compose](https://docs.docker.com/compose/)

### Installation and Setup

1.  **Clone the repository:**

    ```bash
    git clone <repository-url>
    cd <repository-directory>
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Set up environment variables:**

    Create a `.env` file by copying the example file:

    ```bash
    cp .env.example .env
    ```

    The `.env` file contains the credentials for the database and message broker. You can modify them if needed, but the default values are configured to work with the `docker-compose.yml` file.

4.  **Start the services:**

    Use Docker Compose to start the `mongodb` and `rabbitmq` services in the background:

    ```bash
    docker-compose up -d
    ```

5.  **Seed the database (Optional):**

    To populate the database with initial data from `src/dataset/x-ray.json`, run the following command:

    ```bash
    npm run seed
    ```

    This will execute the seed script and insert the sample IoT data into the MongoDB database.

    You can check the status of the containers with `docker-compose ps`.

## Running the Application

Once the services are running, you can start the NestJS application.

```bash
# Development mode with watch
$ npm run start:dev

# Production mode
$ npm run start:prod
```

## Running Tests

```bash
# Unit tests
$ npm run test

# End-to-end tests
$ npm run test:e2e

# Test coverage
$ npm run test:cov
```

## License

This project is [MIT licensed](LICENSE).
