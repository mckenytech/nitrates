//
//  HybridMyNitroTest.swift
//  Pods
//
//  Created by  on 12/21/2025.
//

import Foundation
import UIKit

class HybridMyNitroTest : HybridMyNitroTestSpec {
  // UIView
  var view: UIView = UIView()

  // Props
  var isRed: Bool = false {
    didSet {
      view.backgroundColor = isRed ? .red : .black
    }
  }
}
