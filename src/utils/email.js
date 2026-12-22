import Mailgen from "mailgen";

const emailVerificationMailgenContent = (userName, verificationUrl) => {
    return {
        body:{
            name: userName,
            intro: "Welcom to our app we are excited to have you on board",
            action:{
                instructions: "To verify your email, please click on the following button",
                button:{
                    ccolor:'#b72015',
                    text: "Confirm your account",
                    link: verificationUrl
                }
            },
            outro:"Need help or have any question? Just reply to this email"
        }
    }
};



export {emailVerificationMailgenContent, passwordResetMailgenContent};