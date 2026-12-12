f=require("fs"),n=f.globSync("/input/*")[0],f.writeFileSync("/output/"+n.slice(7,-3)+".out",f.readFileSync(n,"utf8").replace(/([A-Z])\1*|\d+\n?/g,(m,c)=>c?m.length+c:""))
