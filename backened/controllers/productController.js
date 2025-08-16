const productModel =require('../models/productModels');
//Get Products API -/api/v1/products
// Get Products API - /api/v1/products
exports.getProducts = async (req, res, next) => {
  try {
    const query = req.query.keyword
      ? {
          name: {
            $regex: req.query.keyword,
            $options: 'i',
          },
        }
      : {};

    const products = await productModel.find(query); // Use the built query here

    res.json({
      success: true,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch products',
    });
  }
};

//Get Single Products API -/api/v1/products/:id
exports.getSingleProduct= async (req,res,next) => {
    try {
        const product = await productModel.findById(req.params.id);
        res.json({
            success: true,
            product
        })
    } catch (error) {
        res.status(404).json({
            success: false,
            message:'Unable to get Product with that ID'
        })
    }
}