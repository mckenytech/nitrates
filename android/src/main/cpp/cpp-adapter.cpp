#include <jni.h>
#include "MyNitroTestOnLoad.hpp"

JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM* vm, void*) {
  return margelo::nitro::mynitrotest::initialize(vm);
}
