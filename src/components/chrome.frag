#version 300 es
precision highp float;
in vec3 point,normal;
in vec2 uv;
uniform vec3 tint,camera;
uniform float light,detail;
out vec4 color;
float strip(float x,float width){return 1.-smoothstep(width*.55,width,abs(x));}
void main(){
 vec3 n=normalize(normal),v=normalize(vec3(-point.xy*.16,1.));
 float edge=pow(1.-abs(dot(n,v)),3.);
 vec3 r=reflect(-v,n);
 float y=r.y+.24*r.x+.15*sin(r.z*4.+camera.x*3.);
 vec3 interference=.5+.5*cos(5.*r.z+4.*y+vec3(0,2,4));
 vec3 c=vec3(.032,.04,.065)+(.15+.33*light)*(.5+.5*r.x)*vec3(.76,.81,1.);
 c+=vec3(.75,.84,1.)*(smoothstep(.12,.18,y)*(1.-smoothstep(.17,.93,y))+.62*strip(y+.52,.12));
 c+=vec3(1.15)*strip(r.x+.62*r.z-.23,.085)+.46*strip(y+.17,.026);
 c+=tint*(.64*strip(y+.81,.19)+.84*strip(r.x+.77,.1));
 c+=interference*(.25+.46*edge)*(.5+.5*r.z);
 c=mix(c,vec3(.84,.89,1.)+.22*tint,edge*.88);
 if(detail>.5){
  c+=.018*(fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5)-.5);
  c+=.13*pow(max(0.,dot(r,normalize(vec3(-1,1,1)))),16.);
 }
 color=vec4(c,1.);
}
