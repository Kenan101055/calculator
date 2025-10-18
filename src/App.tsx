import { Button, Flex } from "@chakra-ui/react"
import { useState } from "react"
//Number("1  2".replaceAll(" ", ""))  x[index]=="-" ||x[index]=="/" ||x[index]=="*" ||x[index]=="%"
const App = () => {
const [x,setx]=useState("")
let x1:Number;
for(let index = 1;index<x.length;index++){
  if(x[index]=="+"){
    x1=Number(x.replaceAll("+", ""))
    
  }
}
  return (
    <>
   <Flex flexDirection={"column"} marginLeft={"800px"}>
    <Flex flexDirection={"column"}>
    <p>{x}</p>
    <p>{typeof x}</p>
    <p>{x1}</p>
    <p>{typeof x1}</p>
    </Flex>
    <br />
    <Flex>
    <Button onClick={()=>{
      setx(x+"1")
    }
    }>1</Button>
    <Button onClick={()=>{
      setx(x+"2")
    }
    }>2</Button>
    <Button onClick={()=>{
      setx(x+"3")
    }
    }>3</Button>
    </Flex>
    <Flex>
      
    <Button onClick={()=>{
      setx(x+"4")
    }
    }>4</Button>
    <Button onClick={()=>{
      setx(x+"5")
    }
    }>5</Button>
    <Button onClick={()=>{
      setx(x+"6")
    }
    }>6</Button>
    </Flex>
    <Flex>
      
    <Button onClick={()=>{
      setx(x+"7")
    }
    }>7</Button>
    <Button onClick={()=>{
      setx(x+"8")
    }
    }>8</Button>
    <Button onClick={()=>{
      setx(x+"9")
    }
    }>9</Button>
    </Flex>
    <Flex>
      
    <Button onClick={()=>{
      setx(x+"0")
    }
    }>0</Button>
    <Button onClick={()=>{
      setx(x+"+")
    }
    }>+</Button>
    <Button onClick={()=>{
      setx(x+"-")
    }
    }>-</Button>
    </Flex>
    <Flex>
      
    <Button onClick={()=>{
      setx(x+"/")
    }
    }>/</Button>
    <Button onClick={()=>{
      setx(x+"*")
    }
    }>*</Button>
    <Button onClick={()=>{
      setx(x+"%")
    }
    }>%</Button>
    </Flex>
    <Flex>
    <Button w={'150px'}>Enter</Button>
    </Flex>
   </Flex>
    </>
  )
}

export default App