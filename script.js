









        /* Для первой картинки myImg1*/
var modalImg = document.getElementById("img_03");

var img = document.getElementById("myImg1" , "myImg2");


var modal = document.getElementById("myModal_03");
    

    img.onclick = function(){
        modal.style.display = "flex";
        modalImg.src = this.src;
    }
    
    modal.onclick = function() {
        modal.style.display = "none";
    }

/*============================================*/


            /* Для второй картинки myImg2*/
var modalImg = document.getElementById("img_03");

var img = document.getElementById("myImg2");


var modal = document.getElementById("myModal_03");
    

    img.onclick = function(){
        modal.style.display = "block";
        modalImg.src = this.src;
    }
    

/*============================================*/


    
