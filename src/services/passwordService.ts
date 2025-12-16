export default function generatPass() {
    let password: string = ''
    let character: string = 'AD#R$5123T.ÇL:><PDdas!b@$%&'
    let passWordLength = 8
    for(let i = 0; i < passWordLength; i++){
        password += character.charAt(Math.floor(Math.random() * character.length))
    }


    return password
}