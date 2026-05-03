#include <jsi/jsi.h>

using namespace facebook;

// JSI HostObject bypassing the RN Bridge for 120 FPS Telemetry
class SPenTelemetryHostObject : public jsi::HostObject {
public:
    SPenTelemetryHostObject() : x(0), y(0), pressure(0) {}

    jsi::Value get(jsi::Runtime& rt, const jsi::PropNameID& name) override {
        auto propName = name.utf8(rt);
        if (propName == "x") return jsi::Value(x);
        if (propName == "y") return jsi::Value(y);
        if (propName == "pressure") return jsi::Value(pressure); // 0-4096 expected
        
        return jsi::Value::undefined();
    }

    void set(jsi::Runtime& rt, const jsi::PropNameID& name, const jsi::Value& value) override {
        // Read-only from JS, updated via JNI from Samsung SDK callbacks
    }

    std::vector<jsi::PropNameID> getPropertyNames(jsi::Runtime& rt) override {
        return jsi::PropNameID::names(rt, "x", "y", "pressure");
    }

    // Called from JNI when a new hardware motion event arrives
    void updateTelemetry(double newX, double newY, double newPressure) {
        x = newX;
        y = newY;
        pressure = newPressure;
    }

private:
    double x;
    double y;
    double pressure;
};
