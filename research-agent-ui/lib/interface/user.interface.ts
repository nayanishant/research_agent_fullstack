export interface UserDetails {
    email: string;
    name: string;
}

export interface StoredUser {
    email: string;
    name: string;
    daily_limit: number;
    usage_today: number;
    created_at: string;
    updated_at: string;
}

export interface UserResponse {
    message: string;
    user?: StoredUser;
}
