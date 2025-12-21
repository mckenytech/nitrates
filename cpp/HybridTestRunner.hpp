#pragma once

#include "HybridTestRunnerSpec.hpp"
#include "HybridTestObject.hpp"
#include <vector>
#include <memory>
#include <chrono>
#include <thread>
#include <atomic>

#ifdef __ANDROID__
#include <android/log.h>
#define LOG_TAG "NitroCrashTest"
#define LOGI(...) __android_log_print(ANDROID_LOG_INFO, LOG_TAG, __VA_ARGS__)
#else
#define LOGI(...) printf(__VA_ARGS__)
#endif

namespace margelo::nitro::mynitrotest {

class HybridTestRunner : public HybridTestRunnerSpec {
public:
    HybridTestRunner() : HybridObject(TAG), _running(false), _frameCount(0) {
        _lastTime = std::chrono::high_resolution_clock::now();
        _fpsTime = _lastTime;
        LOGI("HybridTestRunner created");
    }

    ~HybridTestRunner() {
        stopLoop();
    }

    std::shared_ptr<HybridTestObjectSpec> createObject() override {
        auto obj = std::make_shared<HybridTestObject>();
        _objects.push_back(obj);
        return obj;
    }

    double getObjectCount() override {
        return static_cast<double>(_objects.size());
    }

    void startLoop() override {
        if (_running) return;
        _running = true;

        LOGI("Starting C++ game loop with %zu objects", _objects.size());

        _loopThread = std::thread([this]() {
            auto lastTime = std::chrono::high_resolution_clock::now();
            auto fpsTime = lastTime;
            int frameCount = 0;
            int totalFrames = 0;

            while (_running) {
                auto now = std::chrono::high_resolution_clock::now();
                double delta = std::chrono::duration<double>(now - lastTime).count();
                lastTime = now;

                auto jsStart = std::chrono::high_resolution_clock::now();
                for (auto& obj : _objects) {
                    obj->update(delta);
                }

                auto jsEnd = std::chrono::high_resolution_clock::now();
                double jsExecMs = std::chrono::duration<double, std::milli>(jsEnd - jsStart).count();

                frameCount++;
                double fpsDelta = std::chrono::duration<double>(now - fpsTime).count();
                if (fpsDelta >= 1.0) {
                    double fps = frameCount / fpsDelta;
                    LOGI("FPS: %.1f | jsExec: %.2fms | objects: %zu", fps, jsExecMs, _objects.size());
                    frameCount = 0;
                    fpsTime = now;
                }
            }

            LOGI("C++ game loop stopped");
        });
    }

    void stopLoop() override {
        _running = false;
        if (_loopThread.joinable()) {
            _loopThread.join();
        }
        _objects.clear();
        LOGI("Cleared %zu objects", _objects.size());
    }

private:
    std::vector<std::shared_ptr<HybridTestObject>> _objects;
    std::chrono::high_resolution_clock::time_point _lastTime;
    std::chrono::high_resolution_clock::time_point _fpsTime;
    std::atomic<bool> _running;
    std::thread _loopThread;
    int _frameCount;
};

} // namespace margelo::nitro::mynitrotest
