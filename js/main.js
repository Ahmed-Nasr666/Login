var userNameInput = document.getElementById('userName');
var userEmailInput = document.getElementById('userEmail');
var userPasswordInput = document.getElementById('userPassword');
var sendEmailInput = document.getElementById('sendEmail');
var sendPasswordInput = document.getElementById('sendPassword');
var signBtnInput = document.getElementById('signBtn');
var sucMessage = document.querySelector('.suc');
var failMessage = document.querySelector('.fail');
var emailExMessage = document.querySelector('.emailEx');
var sendSignLink = document.querySelector('#sendSign');
var fail2Message = document.querySelector('.fail2');
var incorMessage = document.querySelector('.incor');
var myWelcomeMessage = document.getElementById('myWelcome');
var profileList;
if(localStorage.getItem('profileData') != null){
    profileList = JSON.parse(localStorage.getItem('profileData'))
}else{
    profileList =[];
}

    function addProfile(){
         var data= {
        name : userNameInput.value,
        email : userEmailInput.value,
        password : userPasswordInput.value,
    }
    if(userNameInput.value != "" && userEmailInput.value != "" && userPasswordInput.value != ""){
        var exists = profileList.some((u) => u.email === userEmailInput.value);
        if(exists){
            sucMessage.classList.add('d-none');
            failMessage.classList.add('d-none');
            emailExMessage.classList.remove('d-none');
        }else{
            profileList.push(data);
    localStorage.setItem('profileData', JSON.stringify(profileList))
    failMessage.classList.add('d-none');
    sucMessage.classList.remove('d-none'); 
    emailExMessage.classList.add('d-none');
        }
    }
    else{
        sucMessage.classList.add('d-none');
        failMessage.classList.remove('d-none');
        emailExMessage.classList.add('d-none');
    }

    }
    if(sendSignLink){
        sendSignLink.addEventListener('click',function(){
        
        if(sendEmailInput.value != "" && sendPasswordInput.value != ""){
            for(var i=0;i<profileList.length;i++){
            if(profileList[i].email == sendEmailInput.value){
                if(profileList[i].password == sendPasswordInput.value){
                     fail2Message.classList.add('d-none');
            incorMessage.classList.add('d-none');
            localStorage.setItem("x", i);
                    window.location.href = "home.html";
                }else{
                    fail2Message.classList.add('d-none');
                    incorMessage.classList.remove('d-none');
                }
        }else{
            fail2Message.classList.add('d-none');
            incorMessage.classList.remove('d-none');
        }
        }

        }else{
            fail2Message.classList.remove('d-none');
            incorMessage.classList.add('d-none');
        }
    })

    }
    //  var myWelcomeMessage = document.getElementById('myWelcome');
    //  var profileList = JSON.parse(localStorage.getItem('profileData'));
    // var index = JSON.parse(localStorage.getItem('x'));
    // if(profileList && index != null){
    //     myWelcomeMessage.textContent =`Welcome ${profileList[index].name}`;
    // }