// Nella cartella utils solitamente si trova la logica che deve essere applicata a molteplici
// componenti o a controlli, come nel nostro caso

export const validateTask = (title) =>{
    if(!title.trim())
        return "Il titolo è obbligatorio";
    if(title.length < 3)
        return "Il titolo deve avere almeno 3 caratteri";

    return null;
}