#pragma once

#include "HybridTestObjectSpec.hpp"
#include "HybridVec2Handle.hpp"
#include <functional>
#include <memory>

namespace margelo::nitro::mynitrotest {

class HybridTestObject : public HybridTestObjectSpec {
public:
    HybridTestObject() : HybridObject(TAG), _x(0.0), _y(0.0) {
        _posHandle = std::make_shared<HybridVec2Handle>(_x, _y);
    }

    // this crashes at scale
    std::shared_ptr<HybridVec2HandleSpec> getPos() override {
        _posHandle->setX(_x);
        _posHandle->setY(_y);
        return _posHandle;
    }

    // this works fine
    double getX() override { return _x; }
    void setX(double x) override { _x = x; }
    double getY() override { return _y; }
    void setY(double y) override { _y = y; }

    void onUpdate(const std::function<void(double)>& callback) override {
        _updateCallback = callback;
    }

    void update(double delta) {
        if (_updateCallback) {
            _updateCallback(delta);
        }
    }

private:
    double _x;
    double _y;
    std::shared_ptr<HybridVec2Handle> _posHandle;
    std::function<void(double)> _updateCallback;
};

} // namespace margelo::nitro::mynitrotest
