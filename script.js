function generatePassword(lengthPassword){
  let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
  let generatedPassword= "";
  for(let i =0; i<lengthPassword; i++){
    let randomNumber = Math.floor(Math.random()*characters.length);
    generatedPassword +=characters[randomNumber];
}
  return generatedPassword;
}

let password = generatePassword(10);
console.log("Generated password: "+ password);