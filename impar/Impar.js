//mostramos  la  fecha actual

var fechaActual =new Date(Date.now());//Creamos un objeto tipo Date y lo inicializamos con el momento actual

document.getElementById('fecha').innerHTML  =fechaActual.getDate()  +  "  de  " 
 +fechaActual.toLocaleString("es-ES"  ,  {month:"long"})  +fechaActual.getFullYear();

 //mostramos  segundo  actual
 var  segundoActual  =  fechaActual.getSeconds();

 document.getElementById("segundos").innerHTML  =  segundoActual;

 //utilizamos   Math  para  multiplicar  por  PI  y  redondear  el  valor

 var  resultado  =  Math.round(segundoActual  *  Math.PI);

 document.getElementById("resultado").innerHTML  =  resultado;

 //variable  que  cambiará  color

 var  color;

 //la  funcion  cambiará  el  valor  de  la    variable  dependiendo  de  su  paridad
 function  parOImpar(valor){
 	if  (valor  %  2  ==  0)  {
 		color  =  "green";
 		return  "par";
 	}
 	else{
 		color  =  "orange";
 		return  "impar";
 	}
 }

 //mostramos  texto  paridad  cambiamos  color
 document.getElementById("paridad").innerHTML  =  parOImpar(resultado);
 document.getElementsByTagName('body')  [0].style.backgroundColor=  color;

