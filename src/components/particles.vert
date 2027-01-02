#version 300 es
precision highp float;
uniform vec4 state; // previous shape, destination, progress, elapsed seconds
uniform vec3 camera; // horizontal and vertical pointer, local scroll
uniform vec3 tint;
uniform float pixel;
uniform float stride;
out vec4 pigment;
const float TAU=6.28318530718;
mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float hash(float v){return fract(sin(v*31.13)*4375.43);}
vec3 surface(float id,float u,float v){
 float t=TAU*u, a=v*TAU;
 if(id<.5){
  // Corrugated, twisted ribbon around a three-lobed closed spline.
  float k=3.*t+.35*sin(state.w*.6);
  float r=.60+.13*cos(k);
  vec2 band=turn(1.5*t+.15*state.w)*vec2(.34*cos(a),.16*sin(a)+.07*cos(3.*a+t*2.));
  vec3 p=vec3((r+band.x)*vec2(cos(t),sin(t)),band.y+.38*sin(k));
  p.yz=turn(.91)*p.yz;
  p.xy=turn(.46-.04*state.w)*p.xy;
  return p;
 }
 if(id<1.5){
  float h=v*2.-1.;
  return vec3(.65*cos(t)*(1.-pow(max(-h,0.),2.)),.76*h+.17*(1.-abs(cos(t)))*v,.32*sin(t));
 }
 if(id<2.5)return vec3(.66*cos(t),.23*sin(t)+floor(v*3.)*.49-.65+fract(v*3.)*.34,.52*sin(t));
 if(id<3.5){
  float r=.53+.23*cos(5.*t+a);
  return vec3(r*cos(t)+.18*sin(a),r*sin(t)+.17*cos(a),.48*sin(5.*t+a));
 }
 float r=.16+.48*v+.016*cos(t*32.+a);
 if(v<.24)return vec3(.87*cos(t),.62*pow(abs(sin(t)),3.)*sign(sin(t))*(.66+v),.1);
 return vec3(r*cos(t),r*sin(t),.4*sin(a));
}
void main(){
 float i=float(gl_VertexID)*stride;
 float u=floor(i/144.)/800., v=mod(i,144.)/144.;
 float f=smoothstep(0.,1.,clamp(state.z*1.25-.25*v,0.,1.));
 vec3 p=mix(surface(state.x,u,v),surface(state.y,u,v),f);
 float scatter=sin(f*3.14159);
 p.xy=turn(scatter*(.8+p.z))*p.xy;
 p.z+=scatter*(hash(i)-.5)*.62;
 float dust=step(.947,hash(i+23.));
 p*=1.+dust*hash(i+39.)*.52+.8*(1.-smoothstep(0.,1.5,state.w));
 p.xz=turn(camera.x*.52+camera.z*.48)*p.xz;
 p.yz=turn(camera.y*.46)*p.yz;
 float depth=clamp(.55+p.z*.6,0.,1.);
 float beam=pow(.5+.5*cos(12.57*u+v*3.-state.w*1.45),7.);
 float thread=pow(.5+.5*cos(v*TAU*12.),5.);
 vec3 ink=mix(vec3(.20,.11,.83),vec3(.64,.54,1.),depth);
 ink=mix(ink,vec3(.21,.84,1.),smoothstep(.07,.8,p.x-p.y*.6)*.94);
 ink+=vec3(.46,.38,.24)*beam;
 pigment=vec4(mix(ink,tint,.85),.43*(.12+.38*depth+.36*thread+.28*beam)*(1.-dust*.42));
 gl_Position=vec4(p.xy*(.90+.12*p.z)*(1.+.10*camera.z),-.56*p.z,1.);
 gl_PointSize=pixel*(1.+depth+.8*thread+beam)*sqrt(stride);
}
