// Base user type — extend this with your app-specific fields
export type LoggedInUser = {
    user_image: string;
    username: string;
    full_name: string;
    email: string;
    roles: string[];
};
