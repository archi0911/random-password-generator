// function generateStrongPassword(length) {

//   if (length < 8) length = 8;  

//   const chars =
//     "ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
//     "abcdefghijklmnopqrstuvwxyz" +
//     "0123456789" +
//     "!@#$%^&*()";

//   let password = "";

//   for (let i = 0; i < length; i++) {
//     let randomIndex = Math.floor(Math.random() * chars.length);
//     password += chars[randomIndex];
//   }

//   return password;
// }


function generateStrongPassword() {

  let length = document.getElementById("length").value;

  length = Number(length);

  if (length < 8) length = 8;

  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
    "abcdefghijklmnopqrstuvwxyz" +
    "0123456789" +
    "!@#$%^&*()";

  let password = "";

  for (let i = 0; i < length; i++) {
    let randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }

  document.getElementById("field").value = password;
}

