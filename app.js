
        var secert = 4;

        function run(){
            var user = document.getElementById("guess").value;

            if(user == ""){
                document.getElementById("result").innerHTML = "pahle koi number choose kro"
            }
            else if(user == secert){
                document.getElementById("result").innerHTML = "wow correct"
            }
            else {
                document.getElementById("result").innerHTML = "wrong"
            }
        }
    