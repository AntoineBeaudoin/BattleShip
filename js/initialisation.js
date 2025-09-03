const valueursGrille = {
    1: "A",
    2: "B",
    3: "C",
    4: "D",
    5: "E",
    6: "F",
    7: "G",
    8: "H",
    9: "I",
    10: "J"
}

function initialiserGrid(){
    for(let nbGrid = 0; nbGrid < 2; nbGrid++){
        let grid;
        if(nbGrid === 0){
            grid = document.getElementById('GuessGrid');
        }
        else{
            grid = document.getElementById('Grid');
        }
        for(let i = 0; i < 11; i++){
            let rangee = document.createElement('section');
            rangee.classList.add('row');
            for(let j = 0; j < 11; j++){
                let caree = document.createElement('div');
                caree.classList.add('col');
                caree.classList.add('caree');
                if (i === 0){
                    caree.textContent = valueursGrille[j];
                }
                else{
    
                    if (j === 0){
                        caree.textContent = i;
                    }
                    else{
                        caree.dataset.coords = i + "," + valueursGrille[j];
                        caree.dataset.hasShip = false;
                    }
                }
                rangee.appendChild(caree);
            }
            grid.appendChild(rangee);
        }
    }
}

function initialisation()
{
    initialiserGrid();
}

addEventListener("load", initialisation);