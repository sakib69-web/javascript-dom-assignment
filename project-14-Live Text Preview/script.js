const input = document.getElementById("textInput");
const preview = document.getElementById("preview");

input.addEventListener("input", function(){

    if(this.value.trim()===""){
        preview.textContent="Type Something...";
        preview.style.color="#999";
    }else{
        preview.textContent=this.value;
        preview.style.color="#333";
    }

});