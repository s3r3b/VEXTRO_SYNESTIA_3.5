cmake_minimum_required(VERSION 3.10.2)

project(synestiaspen)

# Add source files
add_library(
        synestiaspen
        SHARED
        src/main/cpp/SPenTelemetry.cpp
)

# Target Android 16 (API Level 36)
# MANDATORY: 16KB Memory Page Alignment for C++ JSI objects
# Without this, the shared object will cause a Segmentation Fault on Android 16+
target_link_options(synestiaspen PRIVATE "-Wl,-z,max-page-size=16384")

# Search for the React Native JSI library
find_library(
        JSI_LIB
        jsi
)

# Link JSI to our module
target_link_libraries(
        synestiaspen
        ${JSI_LIB}
)
