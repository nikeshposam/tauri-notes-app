import { useCallback, useEffect, useMemo, useState } from "react";
import { invoke } from '@tauri-apps/api/core';

type Notes = {
    id: number
    title: string
    description: string
};

export interface NoteProps {
    pending: boolean
    error: any
    data: Notes[]
}

export default (): NoteProps => {
    const [pending, setPending] = useState(true);
    const [error, setError] = useState(null);
    const [data, setData] = useState<Notes[]>([]);

    const getAllNotes = useCallback(() => {
        setPending(true);
        invoke<Notes[]>("get_notes")
            .then((notes) => setData(notes))
            .catch((err) => {
                console.error(err)
                setError(err);
            })
            .finally(() => setPending(false));
    }, []);

    useEffect(() => {
        getAllNotes();
    }, []);

    return useMemo(() => ({
        pending,
        error,
        data,
    }), [pending, error, data]);
};
