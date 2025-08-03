import { gql, request } from 'graphql-request';
const MASTER_URL="https://us-west-2.cdn.hygraph.com/content/cmd68368c00mi08w6eprfheq0/master"
const getHello=async()=>{
    const query = gql`
query GetHello {
  hellos {
    id
    name
    image {
      url
    }
  }
}
`
const result= await request(MASTER_URL,query);
return result;
}
const getdulieu=async()=> {
  const query=gql`
  query getdulieu {
  dulieus {
    id
    name
    image {
      url
    }
  }
}`
const result= await request(MASTER_URL,query);
return result;

}


export default{
    getHello
   
}
