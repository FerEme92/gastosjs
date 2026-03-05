alert("hola! bienvenido a la app de gastos")
confirm("seguimos")

let gastoS = [];
let opcion;

while(opcion!==5){

    opcion= Number(prompt(`Elige la opcion deseada 
        1-Agregar Gastos.
        2-Ver Gastos.
        3-Quitar Gastos.
        4- Total de Gastos
        5- salir`));

        if(opcion===1){
            let monto=Number(prompt(`Agrega Monto`));
            let nombre=prompt(`agraga nombre al gasto`);

            let gasto={
                monto:monto,
                nombre:nombre
            };

            gastoS.push(gasto)

            alert("hay gastos llamado: "+ nombre+ " agregado")

        }else if(opcion===2){
            if(gastoS.length===0){
                alert("no hay gastos agregado")
            }else {
                let msj="";
                for (let I=0; I< gastoS.length; I++){
                    
                    msj += gastoS[I].nombre + " $" + gastoS[I].monto + "\n";

                
                }alert(msj);
                
            }

        }else if(opcion===3){
            alert("acontinuacion escriba el nombre del gasto a eliminar");
            let eliminarNombre= prompt(" que gasto va a eliminar?");
            let encontrado=false;


            for (let I=0; I< gastoS.length; I++){ //quiero q recorras cada uno y sigas... y si ves uno q este nombreado, eliminalo.
                if(gastoS[I].nombre===eliminarNombre){

                    let eliminado = gastoS[I].nombre;git branch -M main
                    gastoS.splice(I,1);// I es al q se busco.
                    alert("Se eliminó: " + eliminado);
                    encontrado=true;
                    break;
                }
                if(!encontrado){
                alert("No se encontró el gasto, ten en cuenta que debes escribirlo IGUAL, respetando mayusculas");
                }
            }
            
        }else if(opcion===4){

            if(gastoS.length===0){
                alert("no hay nada que sumar")
            }else{
                    let total =0;
                for(let i = 0; i < gastoS.length; i++){
                total += gastoS[i].monto;
            }
            alert("El total de gastos es: $" + total);
            }

            
        }
            
        }
