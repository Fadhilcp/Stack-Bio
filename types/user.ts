import { Prisma } from "@prisma/client";

export type UserFull = Prisma.UserGetPayload<{
    include: {
        links: true;
        skills: true;
        appearance: true;
    };
}>;

export type UserPublic = Prisma.UserGetPayload<{
    select: {
        id: true;
        username: true;
        name: true;
        bio: true;
        image: true;
        title: true;
        company: true;
        location: true;
        website: true;
        links: true;
        skills: true;
        appearance: true;
    };
}>;