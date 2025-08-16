//select all input element and entire form
var form=document.getElementById("myform")
var username=document.getElementById("username")
var email=document.getElementById("email")
var password=document.getElementById("password")
var cpassword=document.getElementById("cpassword")

//add event listener for the form

form.addEventListener("submit",function(e){

  e.preventDefault()
 validateInputs()

    //if(!validateInputs()) { e.preventDefaul }//

})

//create function for validate the form using if statements

function validateInputs(){
    var usernameval=username.value.trim()
    var emailval=email.value.trim()
    var passwordval=password.value.trim()
    var cpasswordval=cpassword.value.trim()
    let success=true
    
    if (usernameval==="")
    {
        success=false
        setError(username,"User name is required")
    }
    else
    {
       
        setSuccess(username)
    }


    if(emailval==="")
    {
        success=false
        setError(email,"Email is required")
    }
    else
    {
        setSuccess(email)
    }


    if(passwordval==="")
    {
        success=false
        setError(password,"Password is required")
    }
    else
    {
        setSuccess(password)
    }

    if(cpasswordval==="")
    {
        success=false
        setError(cpassword,"Confirm password is required")
    }
    else if(cpasswordval!==passwordval)
    {
        success=false
        setError(cpassword,"Password does not match")
    }
    else
    {
        setSuccess(cpassword)
    }
return success

}

 function setError(element,message){

    var inputGroup= element.parentElement
    var errorElement=inputGroup.querySelector(".error")
    errorElement.innerText=message

    inputGroup.classList.add("error")
    inputGroup.classList.remove("success")
    
}


function setSuccess(element){

    var inputGroup= element.parentElement
    var errorElement=inputGroup.querySelector(".error")
    errorElement.innerText=""

    inputGroup.classList.add("success")
    inputGroup.classList.remove("error")
    
}


