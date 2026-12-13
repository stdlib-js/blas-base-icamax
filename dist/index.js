"use strict";var f=function(e,r){return function(){try{return r||e((r={exports:{}}).exports,r),r.exports}catch(i){throw (r=0, i)}};};var o=f(function(G,d){
var s=require('@stdlib/math-base-special-absf/dist'),w=require('@stdlib/strided-base-reinterpret-complex64/dist'),m=require('@stdlib/number-float64-base-to-float32/dist');function E(e,r,i,b){var t,n,v,a,q,x,u;if(e<1)return-1;if(v=0,e===1)return v;for(t=w(r,0),q=i*2,a=b*2,n=m(s(t[a])+s(t[a+1])),a+=q,u=1;u<e;u++)x=m(s(t[a])+s(t[a+1])),x>n&&(v=u,n=x),a+=q;return v}d.exports=E
});var y=f(function(H,p){
var O=require('@stdlib/strided-base-stride2offset/dist'),g=o();function h(e,r,i){return g(e,r,i,O(e,i))}p.exports=h
});var R=f(function(I,l){
var k=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),j=y(),z=o();k(j,"ndarray",z);l.exports=j
});var A=require("path").join,B=require('@stdlib/utils-try-require/dist'),C=require('@stdlib/assert-is-error/dist'),D=R(),c,_=B(A(__dirname,"./native.js"));C(_)?c=D:c=_;module.exports=c;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
