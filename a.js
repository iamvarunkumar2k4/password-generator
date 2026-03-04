
let includeLowercase=document.getElementById('lower');
let includeUppercase=document.getElementById('upper');
let includeNumber=document.getElementById('number');
let includeSymbols=document.getElementById('symbols');
let view=document.getElementById('password');
let submit=document.getElementById('submit');


function generatePassword(length,includeLowercase,includeUppercase,includeNumber,includeSymbols){
  const lowercase="abcdefghijklmnopqrstuvwxyz";
  const uppercase="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const number="0123456789";
  const symbol="!@#$%&{}:;',./?`~[]";
  let allowedChars="";
  allowedChars+=includeLowercase.checked?lowercase:"";
  allowedChars+=includeUppercase.checked?uppercase:"";
  allowedChars+=includeNumber.checked?number:"";
  allowedChars+=includeSymbols.checked?symbol:"";

  let password="";
  if(length<0)
  {
    return "password length must be atleast 1";
  }
  else if(allowedChars.length==0)
  {
    return "you must atleast one option";
  }
  else
  {
    for(let i=0;i<length;i++)
    {
      let idx=Math.floor(Math.random()*allowedChars.length);
      password+=allowedChars[idx];
    }
    return password;
  }
}


submit.addEventListener('click',(e)=>{
  e.preventDefault();
  let length=document.getElementById('length').value;
  let password=generatePassword(length,
                                includeLowercase,
                                includeUppercase,
                                includeNumber,
                                includeSymbols);
  includeLowercase.checked=false;
  includeNumber.checked=false;
  includeSymbols.checked=false;
  includeUppercase.checked=false;
  view.textContent=`generated password:${password}`;
})
