       let qrimage = document.getElementById("qrimage");
        let image = document.getElementById("image");
        let qrtext = document.getElementById("qrtext");
        let error = document.getElementById("error");
      
function   qrcodegenerator(){

          if(qrtext.value.length  >  0){
            image.src= "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data="+qrtext.value;
            error.innerHTML = "";

          }else{
            image.src="https://tse3.mm.bing.net/th/id/OIP.Y0PsBlMQ94YUEVozDGzf2wHaG3?r=0&rs=1&pid=ImgDetMain&o=7&rm=3";
            image.style.width = "100px";
            error.innerHTML = "<h4>invalid !</h4>";
          }
           
     
        }
