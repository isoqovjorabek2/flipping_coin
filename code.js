// get the previous block hash
web3.eth.getBlock('latest', function(error, block){
    if (!error) {
        let blockValue = web3.utils.toBN(block.hash);
        let FACTOR = web3.utils.toBN("57896044618658097711785492504343953926634992332820282019728792003956564819968");
        let coinFlip = blockValue.div(FACTOR);
        let side = coinFlip.eq(web3.utils.toBN(1)) ? true : false;

        // call the flip function
        contract.flip(side, {from: web3.eth.accounts[0]}, function(err, res){
            if(!err) console.log("Flipped:", side, "tx:", res);
        });
    } else { console.error(error); }
});