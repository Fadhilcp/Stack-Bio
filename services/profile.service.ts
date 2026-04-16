import { UserFull } from "@/types/user";

type UpdateProfileInput = {
  name: string;
  bio: string;
  imageUrl: string;
  username: string;
  location: string;
  company: string;
  website: string;
  role: string;
};

class ProfileService {
    async updateProfile(profile: UpdateProfileInput) {
        await fetch("/api/profile", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: profile.name,
                bio: profile.bio,
                image: profile.imageUrl,
                username: profile.username,
                location: profile.location,
                company: profile.company,
                website: profile.website,
                title: profile.role,
            }),
        });
    }
}

export const profileService = new ProfileService();