const verifyEmailTemplate =({name,url})=>{
    return `
    
    <p>Dear ${name}</p>
    <p>Thank you for registering in Blinkit </p>

    <a href="${url}" style="color:white;background:#2596be;margin-top:10px">Verify Email</a>
    
    
    
    `
}

export default verifyEmailTemplate