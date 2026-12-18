const { faker, allLocales } = require('@faker-js/faker');

function getReplacementValue (replacementPath, request) {
  let id = replacementPath.split(" ")[0];
  let field = replacementPath.split(" ")[1];
  let defaultValue = replacementPath.split(" ")[2];

  if(field) {
    field = field.replaceAll("'","").toString();
  }

  if(defaultValue) {
    defaultValue = defaultValue.replaceAll("'","").toString();
    if(defaultValue.indexOf("{") > -1) {
      //The default value needs a replacement
      defaultValue = defaultValue.replace('{{', '').replace('}}', '').toString();
      defaultValue = getReplacementValue(defaultValue);
    }
  }
  
  switch (id) {
    case '$queryParams':
      return request.query[field] || defaultValue || null;
    case '$headers':
      return request.headers[field] || defaultValue || null;
    case '$pathSegments':
      let index = parseInt(field) + 1;
      return request.path.split("/")[index] || defaultValue || null;
    case '$body':
      if(!field && !defaultValue) {
        return JSON.stringify(request.body);
      } else { 
        return request.body[field] || defaultValue || null;
      }
    case '$guid':
      return faker.string.uuid();
    case '$timestamp':
      return parseInt(new Date().getTime()/1000);
    case '$isoTimestamp':
      return new Date().toISOString();
    case '$randomUUID':
      return faker.string.uuid();
    case '$randomAlphaNumeric':
      return faker.string.alphanumeric()
    case '$randomBoolean':
      return Math.random() >= 0.5 ? true : false
    case '$randomInt':
      return parseInt(faker.string.numeric({ length: 3, allowLeadingZeros: true }))
    case '$randomColor':
      return faker.color.human()
    case '$randomHexColor':
      return faker.color.rgb({ format: 'hex', casing: 'lower' })
    case '$randomAbbreviation':
      return faker.hacker.abbreviation()
    case '$randomIP':
      return faker.internet.ipv4()
    case '$randomIPV6':
      return faker.internet.ipv6()
    case '$randomMACAddress':
      return faker.internet.mac()
    case '$randomPassword':
      return faker.internet.password()
    case '$randomLocale':
      return faker.helpers.arrayElement(Object.keys(allLocales))
    case '$randomUserAgent':
      return faker.internet.userAgent()
    case '$randomProtocol':
      return faker.internet.protocol()
    case '$randomSemver':
      return faker.system.semver()
    case '$randomFirstName':
      return faker.person.firstName()
    case '$randomLastName':
      return faker.person.lastName()
    case '$randomFullName':
      return faker.person.fullName();
    case '$randomNamePrefix':
      return faker.person.prefix()
    case '$randomNameSuffix':
      return faker.person.suffix()
    case '$randomJobArea':
      return faker.person.jobArea()
    case '$randomJobDescriptor':
      return faker.person.jobDescriptor()
    case '$randomJobTitle':
      return faker.person.jobTitle()
    case '$randomJobType':
      return faker.person.jobType()
    case '$randomPhoneNumber':
      return faker.helpers.replaceSymbols('###-###-####')
    case '$randomPhoneNumberExt':
      return faker.helpers.replaceSymbols('##-###-###-####')
    case '$randomCity':
      return faker.location.city()
    case '$randomStreetName':
      return faker.location.street()
    case '$randomStreetAddress':
      return faker.location.streetAddress()
    case '$randomCountry':
      return faker.location.country()
    case '$randomCountryCode':
      return faker.location.countryCode()
    case '$randomLatitude':
      return faker.location.latitude()
    case '$randomLongitude':
      return faker.location.longitude()
    case '$randomAvatarImage':
      return faker.image.avatar()
    case '$randomImageUrl':
      return faker.image.url()
    case '$randomAbstractImage':
      return faker.image.url()
    case '$randomAnimalsImage':
      return faker.image.url() 
    case '$randomBusinessImage':
      return faker.image.url()
    case '$randomCatsImage':
      return faker.image.url()
    case '$randomCityImage':
      return faker.image.url()
    case '$randomFoodImage':
      return faker.image.url()
    case '$randomNightlifeImage':
      return faker.image.url()
    case '$randomFashionImage':
      return faker.image.url()
    case '$randomPeopleImage':
      return faker.image.url()
    case '$randomNatureImage':
      return faker.image.url()
    case '$randomSportsImage':
      return faker.image.url()
    case '$randomTransportImage':
      return faker.image.url()
    case '$randomImageDataUri':
      return faker.image.dataUri()
    case '$randomBankAccount':
      return faker.finance.accountNumber() 
    case '$randomBankAccountName':
      return faker.finance.accountName()
    case '$randomCreditCardMask':
      return faker.string.numeric(4)
    case '$randomBankAccountBic':
      return faker.finance.bic()
    case '$randomBankAccountIban':
      return faker.finance.iban() 
    case '$randomTransactionType':
      return faker.finance.transactionType()
    case '$randomCurrencyCode':
      return faker.finance.currencyCode()
    case '$randomCurrencyName':
      return faker.finance.currencyName()
    case '$randomCurrencySymbol':
      return faker.finance.currencySymbol()
    case '$randomBitcoin':
      return faker.finance.bitcoinAddress()
    case '$randomCompanyName':
      return faker.company.name()
    case '$randomCompanySuffix':
      return faker.helpers.arrayElement(['Inc', 'LLC', 'Group', 'and Sons'])
    case '$randomBs':
      return faker.company.buzzPhrase()
    case '$randomBsAdjective':
      return faker.company.buzzAdjective()
    case '$randomBsBuzz':
      return faker.company.buzzVerb()
    case '$randomBsNoun':
      return faker.company.buzzNoun()
    case '$randomCatchPhrase':
      return faker.company.catchPhrase()
    case '$randomCatchPhraseAdjective':
      return faker.company.catchPhraseAdjective()
    case '$randomCatchPhraseDescriptor':
      return faker.company.catchPhraseDescriptor()
    case '$randomCatchPhraseNoun':
      return faker.company.catchPhraseNoun()
    case '$randomDatabaseColumn':
      return faker.database.column()
    case '$randomDatabaseType':
      return faker.database.type()
    case '$randomDatabaseCollation':
      return faker.database.collation()
    case '$randomDatabaseEngine':
      return faker.database.engine()
    case '$randomDateFuture':
      return faker.date.future()
    case '$randomDatePast':
      return faker.date.past()
    case '$randomDateRecent':
      return faker.date.recent()
    case '$randomWeekday':
      return faker.date.weekday()
    case '$randomMonth':
      return faker.date.month()
    case '$randomDomainName':
      return faker.internet.domainName()
    case '$randomDomainSuffix':
      return faker.internet.domainSuffix()
    case '$randomDomainWord':
      return faker.internet.domainWord()
    case '$randomEmail':
      return faker.internet.email()
    case '$randomExampleEmail':
      return faker.internet.exampleEmail()
    case '$randomUserName':
      return faker.internet.username()
    case '$randomUrl':
      return faker.internet.url()
    case '$randomFileName':
      return faker.system.commonFileName()
    case '$randomFileType':
      return faker.system.commonFileType()
    case '$randomFileExt':
      return faker.system.fileExt()
    case '$randomCommonFileName':
      return faker.system.commonFileName()
    case '$randomCommonFileType':
      return faker.system.commonFileType()
    case '$randomCommonFileExt':
      return faker.system.fileExt()
    case '$randomFilePath':
      return faker.system.filePath()
    case '$randomDirectoryPath':
      return faker.system.directoryPath()
    case '$randomMimeType':
      return faker.system.mimeType()
    case '$randomPrice':
      return faker.commerce.price()
    case '$randomProduct':
      return faker.commerce.product()
    case '$randomProductAdjective':
      return faker.commerce.productAdjective()
    case '$randomProductDescription':
      return faker.commerce.productDescription()
    case '$randomProductMaterial':
      return faker.commerce.productMaterial()
    case '$randomProductName':
      return faker.commerce.productName()
    case '$randomDepartment':
      return faker.commerce.department()
    case '$randomNoun':
      return faker.word.noun()
    case '$randomVerb':
      return faker.word.verb()
    case '$randomIngverb':
      return faker.hacker.ingverb()
    case '$randomAdjective':
      return faker.word.adjective()
    case '$randomWord':
      return faker.lorem.word()
    case '$randomWords':
      return faker.lorem.words()
    case '$randomPhrase':
      return faker.hacker.phrase()
    case '$randomLoremWord':
      return faker.lorem.word()
    case '$randomLoremWords':
      return faker.lorem.words()
    case '$randomLoremSentence':
      return faker.lorem.sentence()
    case '$randomLoremSentences':
      return faker.lorem.sentences()
    case '$randomLoremParagraph':
      return faker.lorem.paragraph()
    case '$randomLoremParagraphs':
      return faker.lorem.paragraphs(Math.ceil(Math.random() * 5),'\\n')
    case '$randomLoremText':
      return faker.lorem.text()
    case '$randomLoremSlug':
      return faker.lorem.slug()
    case '$randomLoremLines':
      return faker.lorem.paragraphs(1,'\\n')
    default:
      return null
  }
}

module.exports = {
  getReplacementValue: getReplacementValue
}