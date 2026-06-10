import { defineConfig } from 'drizzle-kit'

export default defineConfig({
	schema: './lib/server/db/schema.ts',
	out: './lib/server/db/migrations',
	dialect: 'turso',
	dbCredentials: {
		url: process.env.TURSO_DATABASE_URL!,
		authToken: process.env.TURSO_AUTH_TOKEN
	}
})
