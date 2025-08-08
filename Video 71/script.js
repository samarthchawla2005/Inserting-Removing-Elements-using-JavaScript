/*

CONSOLE
    
document.querySelector(".container").innerText
'Hey I am a box\nHey I am a box'

document.querySelector(".box").innerText
'Hey I am a box'

document.querySelector(".container").innerHTML
'\n        <div class="box">Hey I am a box</div>\n        <div class="box">Hey I am a box</div>\n    '

document.querySelector(".box").innerHTML
'Hey I am a box'

document.querySelector(".container").outerHTML
'<div class="container">\n        <div class="box">Hey I am a box</div>\n        <div class="box">Hey I am a box</div>\n    </div>'

document.querySelector(".box").outerHTML
'<div class="box">Hey I am a box</div>'

document.querySelector(".container").tagName
'DIV'

document.querySelector(".container").nodeName
'DIV'

document.querySelector(".container").textContent
'\n        Hey I am a box\n        Hey I am a box\n    '

document.querySelector(".container").hidden
false

document.querySelector(".container").hidden = true
true

document.querySelector(".container").hidden
true

document.querySelector(".container").hidden = false
false

document.querySelector(".container").hidden
false

document.querySelector(".box").innerHTML = "Okay I know that you are a box"
'Okay I know that you are a box'

document.querySelector(".box").hasAttribute("style")
false

//After adding 'display:flex'

document.querySelector(".box").hasAttribute("style")
true

document.querySelector(".box").getAttribute("style")
'display: flex;'

//Style Attribute changed

document.querySelector(".box").setAttribute("style", "display: inline")
undefined

document.querySelector(".box").getAttribute("style")
'display: inline'

document.querySelector(".box").attributes
NamedNodeMap {0: class, 1: style, class: class, style: style, length: 2}

document.querySelector(".box").removeAttribute("style")
undefined

document.querySelector(".box").getAttribute("style")
null

document.designMode
'off'

document.designMode = 'ON'
'ON'

document.querySelector(".box").dataset
DOMStringMap {createdby: 'Samarth Chawla'}

document.querySelector(".box").remove()
undefined

//changes:-

I am inserted before HTML begins
I am inserted after HTML begins
Hey I am a box
I am inserted before HTML ends
I am inserted after HTML ends

document.querySelector(".container").classList
DOMTokenList(3) ['container', 'red', 'bg-green', value: 'container red bg-green']

document.querySelector(".container").className
'container red bg-green'

document.querySelector(".container").classList.add("SAM")
undefined
document.querySelector(".container").className
'container red bg-green SAM'

document.querySelector(".container").classList.remove("SAM")
undefined
document.querySelector(".container").className
'container red bg-green'

document.querySelector(".container").classList.add("SAM")
undefined
document.querySelector(".container").className
'container red bg-green SAM'
document.querySelector(".container").classList.toggle("SAM")
false
document.querySelector(".container").className
'container red bg-green'

document.querySelector(".container").className
'container red bg-green'
document.querySelector(".container").classList.toggle("SAM")
true
document.querySelector(".container").className
'container red bg-green SAM'




*/

