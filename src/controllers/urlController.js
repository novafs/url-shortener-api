import {
  selectAll,
  select,
  insert,
  update,
  deleteData,
  countData,
} from "../models/urlModel.js";
import commonHelper from "../helper/common.js";
import crypto from "node:crypto";

function generateRandomString(length) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  const randomBytes = crypto.randomBytes(length);

  for (let i = 0; i < length; i++) {
    // Map each byte to an index in our character set
    result += chars.charAt(randomBytes[i] % chars.length);
  }

  return result;
}

export const getAllUrls = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 25;
    const offset = (page - 1) * limit;
    const sortby = req.query.sortby || "createdAt";
    const sort = req.query.sort || "ASC";
    const result = await selectAll({ limit, offset, sort, sortby });
    const {
      rows: [count],
    } = await countData();
    const totalData = parseInt(count.count);
    const totalPage = Math.ceil(totalData / limit);
    const pagination = {
      currentPage: page,
      limit: limit,
      totalData: totalData,
      totalPage: totalPage,
    };
    commonHelper.response(
      res,
      result.rows,
      200,
      "Get Urls Data success",
      pagination,
    );
  } catch (error) {
    console.log(error);
  }
};

export const getDetailUrl = async (req, res) => {
  try {
    const urlAddress = req.params.urlAddress;
    const result = await select(urlAddress);
    if (result.rows.length === 0) {
      return commonHelper.response(res, null, 404, "Url not found");
    }
    commonHelper.response(res, result.rows, 200, "Get Url By Id Success");
  } catch (error) {
    res.send(error);
  }
};

export const insertUrl = async (req, res) => {
  try {
    const urlTarget = req.body.urlTarget;
    let urlAddress, checkUrl;

    do {
      urlAddress = generateRandomString(8);
      checkUrl = await select(urlAddress);
    } while (checkUrl.rows.length !== 0);

    const createdAt = new Date();

    const data = {
      urlAddress,
      urlTarget,
      createdAt,
    };
    await insert(data);
    commonHelper.response(res, data, 201, "Url Created Succesfully");
  } catch (error) {
    console.error("Error in insertUrl:", error);
    res.status(500).json({
      status: "error",
      statusCode: 500,
      message: "Failed to create new Url",
      error: error.message,
    });
  }
};

export const updateUrl = async (req, res) => {
  try {
    // if (user.role !== "admin") {
    //   return res.status(403).json({ message: "Access denied" });
    // }

    const { urlAddress, newUrlAddress } = req.body;
    const url = await select(urlAddress);
    const updatedAt = new Date();

    const data = {
      oldUrlAddress: urlAddress,
      newUrlAddress,
      updatedAt,
    };
    await update(data);
    commonHelper.response(res, data, 201, "Url Updated Succesfully");
  } catch (error) {
    console.error("Error in editUrl:", error);
    res.status(500).json({
      status: "error",
      statusCode: 500,
      message: "Failed to edit Url",
      error: error.message,
    });
  }
};

export const deleteUrl = async (req, res) => {
  try {
    const { urlAddress } = req.body;
    const data = {
        urlAddress,
        deletedAt: new Date(),
    }
    await deleteData(urlAddress);
    commonHelper.response(res, data, 200, "Url deleted succesfully");
  } catch (error) {
    console.error("Error in deleteUrl:", error);
    res.status(500).json({
      status: "error",
      statusCode: 500,
      message: "Failed to delete Url",
      error: error.message,
    });
  }
};
