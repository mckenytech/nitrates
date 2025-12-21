#pragma once

#include "HybridVec2HandleSpec.hpp"

namespace margelo::nitro::mynitrotest {

class HybridVec2Handle : public HybridVec2HandleSpec {
public:
    HybridVec2Handle() : HybridObject(TAG), _x(0.0), _y(0.0) {}
    HybridVec2Handle(double x, double y) : HybridObject(TAG), _x(x), _y(y) {}

    double getX() override { return _x; }
    void setX(double x) override { _x = x; }
    double getY() override { return _y; }
    void setY(double y) override { _y = y; }

private:
    double _x;
    double _y;
};

} // namespace margelo::nitro::mynitrotest
