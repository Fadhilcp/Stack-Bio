import { ILink } from "@/types/link";

class LinkService {
    async addLink(link: Omit<ILink, "id">){
        const response = await fetch("/api/links", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(
                    link
                ),
        });

        return response.json();
    }

    async deleteLink(linkId: string){
        await fetch(`/api/links/${linkId}`, {
            method: "DELETE",
        });
    }

    async updateLink(linkId: string, linkData: Partial<ILink>){
        const response = await fetch(`/api/links/${linkId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(
                linkData
            ),
        });

        return response.json()
    }
}

export const linkService = new LinkService();