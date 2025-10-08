// PromptSync //
const prompt = require("prompt-sync")()

// Function //
function weLoveArrays(){
    console.clear()

    var quit = 0
    var tryagain = 0
    const basicarray = []

    for (var i = 0; i < 100; i++){
        basicarray.push(Math.round(Math.random()*100))
    }

    function removeEven(Array){
        console.clear()
        var ArrayL = Array.length

        for (var i = 0; i < ArrayL; i++){
            var temp = Array.shift(i-1,i)

            if ((temp % 2) !== 0){
                Array.push(temp)
            }
        }

        console.log("\nRemoved Even Numbers")
        console.log(Array)
    }

    function removeDuplicates(Array){
        console.clear()

        var ArrayL = Array.length
        var TempArray = []

        for (var i = 0; i < ArrayL; i++){
            var isDupe = 0
            var Temp = Array.shift(i-1,i)
            var tempArrayL = TempArray.length
            for (var o = 0; o < tempArrayL; o++){
                var Temp2 = TempArray.shift(o-1,o)
                if (Temp == Temp2){
                    isDupe = 1;
                }
                TempArray.push(Temp2)
            }

            TempArray.push(Temp)
            if (isDupe == 0){
                Array.push(Temp)
            }
        }

        console.log("\nRemoved Duplicate Numbers")
        console.log(Array)
    }

    function checkIfNumber(Array){
        console.clear()
        console.log("\nNumber you want to find?")
        var pick = prompt()
        pick = parseInt(pick)

        var ArrayL = Array.length
        var Exists = 0

        console.clear()
        for (var i = 0; i < ArrayL; i++){
            var temp = Array.shift(i-1,i)
            Array.push(temp)
            
            if (temp == pick){
                Exists = 1;
            }
        }

        if (Exists == 1){
            console.log("\nIt Exists In The Array")
        } else {
            console.log("\nIt doesnt exist in the array")
        }
    }

    function asciiObjects(Array){
        console.clear()
        
        var ArrayL = Array.length

        for (var i = 0; i < ArrayL; i++){
            var temp = Array.shift(i-1,i)
            var ascii = ""


            if (temp >= 65 && temp <= 90){
                ascii = String.fromCharCode(temp)
            } else if (temp >= 97 && temp <= 122){
                ascii = String.fromCharCode(temp)
            }

            if (ascii != ""){
                var object = {
                    "Ascii":ascii
                }
                Array.push(object)
            }
        }

        console.log(Array)
    }

    while (quit == 0){
        if (tryagain == 0){
            console.log("\nPlease Choose A Function\n\t1. removeEven()\n\t2. removeDuplicates()\n\t3. checkIfNumber()\n\t4. asciiObjects() --WARNING: MAKES ARRAY UNUSABLE FOR OTHER FUNCTIONS--\n\t5. Display Array\n\t6. Create New Array --WARNING: OVERWRITES CURRENT ARRAY VALUES--\n\t7. Quit")
        } else {
            console.log("\nInvalid Input! 1-7!\n\t1. removeEven()\n\t2. removeDuplicates()\n\t3. checkIfNumber()\n\t4. asciiObjects() --WARNING: MAKES ARRAY UNUSABLE FOR OTHER FUNCTIONS--\n\t5. Display Array\n\t6. Create New Array --WARNING: OVERWRITES CURRENT ARRAY VALUES--\n\t7. Quit")
        }
        var choice = prompt()
        choice = parseInt(choice)

        if (choice == 1){
            removeEven(basicarray)
            tryagain = 0
        } else if (choice == 2){
            removeDuplicates(basicarray)
            tryagain = 0
        } else if (choice == 3){
            checkIfNumber(basicarray)
            tryagain = 0
        } else if (choice == 4){
            asciiObjects(basicarray)
            tryagain = 0
        } else if (choice == 5){
            console.clear()
            console.log(basicarray)
            tryagain = 0
        } else if (choice == 6){
            console.clear()
            console.log("\nNew Array Range")
            var temp = prompt()
            temp = parseInt(temp)

            console.log("\nMaximum Number Value")
            var temp2 = prompt()
            temp2 = parseInt(temp2)

            var tempL = basicarray.length
            for (var i = 0; i < tempL; i++){
                basicarray.shift(i-1,i)
            }

            for (var i = 0; i < temp; i++){
                basicarray.push(Math.round(Math.random()*temp2))
            }
            console.clear()

            console.log(basicarray)
        } else if (choice == 7){
            quit = 1
        } else {
            console.clear()
            tryagain = 1
        }
    }
}

// Start //
weLoveArrays()