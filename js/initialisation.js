function initialiserGrid(){
    let grid = document.getElementById('Grid');
    for(let i = 0; i < 10; i++){
        let rangee = document.createElement('section');
        rangee.classList.add('row');
        for(let i = 0; i < 10; i++){
            let caree = document.createElement('div');
            caree.classList.add('col');
            rangee.appendChild(caree);
        }
        grid.appendChild(rangee);
    }
}

function initialisation()
{
    initialiserGrid();
}

addEventListener("load", initialisation);