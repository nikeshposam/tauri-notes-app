import { createContext, useContext } from 'react'
import { Input } from '../../components/Input'
import Card from '../../components/Card'
import useNotes, { NoteProps } from '../../hooks/useNotes';

const NotesContext = createContext<NoteProps>({
    pending: true,
    error: null,
    data: []
});

const NotesPage = () => {
    const { pending, error, data } = useContext(NotesContext);
    return (
        <>
            <div className="mb-10">
                <Input type="text" name="search" id="search" placeholder="Search for notes" />
            </div>
            <div className="grid grid-cols-2 gap-4">
                {pending ? "Loading" :
                    error ? <div>{error}</div> :
                        data.map((note) => (
                            <Card key={`card_${note.id}`} className="break-inside-avoid">
                                <Card.CardTitle className="mb-2">{note.title}</Card.CardTitle>
                                <Card.CardDescription>{note.description}</Card.CardDescription>
                            </Card>
                        ))}
            </div>
        </>
    )
}

export default () => {
    const notesProps = useNotes();
    return (
        <NotesContext.Provider value={notesProps}>
            <NotesPage />
        </NotesContext.Provider>
    )
}