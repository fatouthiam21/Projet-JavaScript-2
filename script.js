// Fonctions de manipulation de chaînes de caractères :

// Inverser une chaîne de caractères : Écrivez une fonction qui inverse une chaîne de caractères donnée.
function inverse(texte){
    return texte.split('').reverse().join('');
}
console.log(inverse('bonjour'));

// Compter les caractères : Créez une fonction qui compte le nombre de caractères dans une chaîne de caractères.
function compte(texte){
    n = 0;
    for (let i = 0; i <= texte.length-1; i++){
        n += 1
    }
    return n;
}
console.log(compte("world"))

// Mise en majuscules des mots : implémentez une fonction qui met en majuscule la première lettre de chaque mot d’une phrase.
function maj(phrase){
    return phrase
        .split(' ') 
        .map(word => word.charAt(0).toUpperCase() + word.slice(1)) 
        .join(' ');
}
 console.log(maj("le développement web"))


//  Fonctions de tableau :
// Trouver le maximum et le minimum : Écrivez des fonctions pour trouver les valeurs maximales et minimales dans un tableau de nombres.
function Min(array){
    return Math.min(...array)
}
console.log(Min([5, 8, -1, 0, 2]));

function Max(array){
    return Math.max(...array)
}
console.log(Max([5, 8, -1, 0, 2]));

// Somme d'un tableau : Créez une fonction qui calcule la somme de tous les éléments d'un tableau.
function SumTab(arr){
    sum = 0;
    for (let num of arr){
        sum += num;
    }
    return sum
}
console.log(SumTab([5, 8, -1, 0, 2]));

// Filtrer un tableau : implémentez une fonction qui filtre les éléments d’un tableau en fonction d’une condition donnée.
function compact(arr) {
	const result = arr.filter((num) =>((num != false) && (num != null)&& (num != 0)&& (num != "")&& (num != undefined) &&(num != NaN)))
	return result
}
console.log(compact([0, 1, false, 2, "", 3]));

// Fonctions mathématiques :
// Factorielle : Écrivez une fonction pour calculer la factorielle d'un nombre donné.
function factorielle(n){
    fact = 1;
    for (let i = 1; i <= n; i++ ){
       fact *= i; 
    }
    return fact;
}
console.log(factorielle(5));

// Vérification des nombres premiers : Créez une fonction pour vérifier si un nombre est premier ou non.
function premiers(nbre){
    for (let i = 2; i < nbre; i++ ){
        if (nbre % i == 0){
            return (`${nbre} n'est pas un nombre premier`)
        }
    }
    return (`${nbre} est un nombre premier`)
}
console.log(premiers(79));

// Suite de Fibonacci : Implémentez une fonction qui génère la suite de Fibonacci jusqu'à un nombre donné de termes. (Recherchez sur Internet.)
function fibonacci(n_termes){
    if (n_termes <= 0){
        return [];
    }
    if (n_termes === 1){
        return [0];
    }
    let suite = [0, 1];
    for (let i = 2; i < n_termes; i++){
        let prochain_terme = suite[suite.length - 1] +suite[suite.length - 2]
        suite.push(prochain_terme);
    }
    return suite;
}
console.log(fibonacci(10));