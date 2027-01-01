#version 300 es
precision highp float;
in vec4 pigment;
uniform float light;
out vec4 color;
void main(){
 float d=length(gl_PointCoord-.5)*2.;
 float a=(1.-smoothstep(.15,1.,d))*pigment.a;
 vec3 ink=mix(pigment.rgb,vec3(.25,.13,.78)+.12*pigment.rgb,light);
 color=vec4(ink*a,a);
}
