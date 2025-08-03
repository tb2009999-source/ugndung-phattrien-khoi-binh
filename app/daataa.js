import { gql, request } from 'graphql-request';
const BINHLE="https://eu-west-2.cdn.hygraph.com/content/cmdg7oetg02wi07w2gib4xril/master"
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
const result= await request(BINHLE,query);
return result;
}
export default{    getdulieu
}