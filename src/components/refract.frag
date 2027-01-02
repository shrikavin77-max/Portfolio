#version 300 es
precision highp float;
uniform sampler2D plate;
uniform float wave;
in vec2 uv;
out vec4 color;
void main(){
 vec2 p=uv-.5;
 float r=length(p);
 vec2 bend=wave*p*sin(42.*r-6.*wave)*.085;
 color=texture(plate,uv+bend);
 color.r=texture(plate,uv+1.13*bend).r;
}
