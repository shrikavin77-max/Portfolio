#version 300 es
precision highp float;
uniform vec4 state;
uniform vec3 camera;
uniform float grid;
out vec3 normal,point;
out vec2 uv;
const float tau=6.2831853;
mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec3 form(float id,float t,float a){
 float w=state.w*.44+camera.x;
 vec2 radial=vec2(cos(t),sin(t));
 if(id<.5){
   float k=3.*t+w;
   vec2 tube=turn(1.5*t+w)*vec2(.35*cos(a),.205*sin(a)+.043*sin(3.*a+2.*t+w));
   float r=.555+.13*cos(k)+tube.x;
   vec3 p=vec3(radial*r,tube.y+.36*sin(k));
   p.yz=turn(.87)*p.yz;
   p.xy=turn(.53+.11*sin(w))*p.xy;
   return p;
 }
 if(id<1.5){
   float y=sin(a);
   float r=pow(abs(cos(a)),.42);
   return vec3(.72*r*(1.+.26*y)*cos(t),.78*y+.12*abs(cos(t))*r,.36*r*sin(t));
 }
 if(id<2.5){
   float row=floor(float(gl_InstanceID)*3./grid);
   float b=a*3.;
   float r=.50+.18*cos(b);
   return vec3(r*cos(t),(row-1.)*.48+.17*sin(b)+.22*sin(t),r*sin(t)*.72);
 }
 if(id<3.5){
   float r=.56+.22*cos(5.*t+w)+.145*cos(a);
   return vec3(radial*r,.31*sin(t*5.+w)+.21*sin(a));
 }
 float r=.52+.265*cos(a);
 return vec3(radial*r,.205*sin(a)+.105*cos(2.*t)+.06*sin(6.*t+w));
}
vec3 sampleAt(vec2 st){
 float t=st.x*tau,a=st.y*tau;
 float f=smoothstep(0.,1.,state.z);
 vec3 p=mix(form(state.x,t,a),form(state.y,t,a),f);
 p.xy=turn(sin(f*3.14159)*p.z*2.)*p.xy;
 p*=1.+.022*sin(9.*p.x+state.w)*cos(p.y*7.+camera.y*4.);
 p.xz=turn(camera.x*.69+camera.z*.93)*p.xz;
 p.yz=turn(camera.y*.64+.22*camera.z)*p.yz;
 return p;
}
void main(){
 uv=vec2(gl_VertexID/2,gl_InstanceID+gl_VertexID%2)/vec2(grid*3.,grid);
 point=sampleAt(uv);
 normal=cross(sampleAt(uv+vec2(.0004,0))-point,sampleAt(uv+vec2(0,.0004))-point)*100000.;
 gl_Position=vec4(point.xy*(.94+camera.z*.1),-point.z*.6,1.-.14*point.z);
}
