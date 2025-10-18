import { ChatType } from "@prisma/client";
import { prisma } from "../libs/prisma";

export async function getOrCreatePrivateChat(
    userId: string,
    to: string
) {
    const sorted = [userId, to].sort();
    // we sort to avoid duplicates. No matter who starts the chat; you or the other person, the sorted array is always the same. 
    const existing = await prisma.chat.findFirst({
        where: {
            type: ChatType.PRIVATE, members: {
                every: { id: { in: sorted } }
            }
        }
    }); // we need that here; because while searching, [A, B] and [B, A] will be treated different.

    if (existing) return existing;

    return prisma.chat.create({
        data: {
            type: ChatType.PRIVATE,
            members: { connect: [{ id: userId }, { id: to }] },
        }
    });
}

export async function getOrCreateGroupChat(
    userId: string,
    groupId: string
) {
    const existing = await prisma.chat.findUnique({
        where: { groupId }
    });

    if (existing) return existing;

    return prisma.chat.create({
        data: {
            type: ChatType.GROUP,
            groupId,
            members: { connect: { id: userId } }
        }
    });
}

