interface PresenceMember {
    userId: string; email: string; socketId: string
}

const store = new Map<string, Map<string, PresenceMember>>()


    export async function addPresence(pid: string, m: PresenceMember) {
    if (!store.has(pid)) store.set(pid, new Map())
    store.get(pid)!.set(m.socketId, m)
}

export async function removePresence(pid: string, sid: string) {
    store.get(pid)?.delete(sid)
    if (store.get(pid)?.size === 0) store.delete(pid)
}

export async function removePresenceAll(sid: string): Promise<string[]> {
    const affected: string[] = []
    for (const [pid, members] of store) {
        if (members.has(sid)) {
            members.delete(sid); affected.push(pid)
            if (members.size === 0) store.delete(pid)
        }
    }
    return affected
}

export async function getPresence(pid: string) {
    const members = store.get(pid)
    if (!members) return []
    const unique = new Map<string, string>()
    for (const m of members.values()) unique.set(m.userId, m.email)
    return Array.from(unique, ([userId, email]) => ({ userId, email }))
}