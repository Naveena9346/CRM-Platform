# Production Makefile for Enterprise Large-Scale CRM Platform
.PHONY: install build start dev test clean

install:
	npm install

build:
	npx prisma generate --schema=packages/database/prisma/schema.prisma
	npm run build

start:
	npm run start

dev:
	npm run dev

test:
	npm test

clean:
	rm -rf dist node_modules .next
