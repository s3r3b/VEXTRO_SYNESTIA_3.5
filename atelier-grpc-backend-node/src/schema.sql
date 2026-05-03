CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- STEP 1: Collections hierarchy
CREATE TABLE collections (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL,
    parent_id UUID REFERENCES collections(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    created_at BIGINT NOT NULL
);

-- STEP 3 (Map 22): Shared Atelier Permissions
CREATE TABLE notebook_permissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    notebook_id UUID NOT NULL REFERENCES notebooks(id) ON DELETE CASCADE,
    user_id UUID NOT NULL,
    role TEXT CHECK (role IN ('Viewer', 'Editor', 'Owner')) NOT NULL
);

-- STEP 3, 5: Database schema for notebooks
CREATE TABLE notebooks (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL,
    collection_id UUID REFERENCES collections(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    cover_metadata JSONB,
    updated_at BIGINT NOT NULL,
    deleted_at BIGINT -- STEP 5: Soft Delete mechanism
);

CREATE TABLE pages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    notebook_id UUID NOT NULL REFERENCES notebooks(id) ON DELETE CASCADE,
    storage_path TEXT NOT NULL,
    order_index INTEGER NOT NULL
);

CREATE TABLE audio_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    notebook_id UUID NOT NULL REFERENCES notebooks(id) ON DELETE CASCADE,
    session_id TEXT NOT NULL,
    media_path TEXT NOT NULL
);
