const User = require("../modules/UserSchema");
const catchAsync = require("../Utlis/catchAsync");

exports.getAllUser = catchAsync(async (req, res, next) => {
  const Users = User.find({});

  res.status(200).json({
    message: "this is all users!",
    data: {
      data: Users,
    },
  });
});

exports.getUser = catchAsync(async (req, res, next) => {
  const { id } = req.body;
  const userr = await User.find({ id });
  res.status(200).json({
    message: "succes",
    data: {
      data: userr,
    },
  });
});

exports.deleteUser = catchAsync(async (req, res, next) => {
  const { id } = req.body;
  const userr = await User.findByIdAndDelete({ id });
  res.status(200).json({
    message: "succes",
  });
});

exports.creatUser = catchAsync(async (req, res, next) => {
  const { name, email, password, passwordConfirm } = req.body;

  const user = await User.create({ name, email, password, passwordConfirm });

  res.status(201).json({
    status: "User added Succseffuly",
  });
});
